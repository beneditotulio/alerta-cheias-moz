using AlertaCheiasMoz.Api.Hubs;
using AlertaCheiasMoz.Api.Models;
using AlertaCheiasMoz.Api.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSingleton<InMemoryDataStore>();
builder.Services.AddSingleton<DemoModeService>();
builder.Services.AddHostedService<SimulationBackgroundService>();
builder.Services.AddSignalR();
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins(
                "http://localhost:5173",
                "http://127.0.0.1:5173",
                "http://localhost:4173")
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});

var app = builder.Build();

app.UseCors();

var store = app.Services.GetRequiredService<InMemoryDataStore>();
store.Seed();

// --- Dashboard ---
app.MapGet("/api/dashboard", () => store.ObterResumo());

// --- Sensores ---
app.MapGet("/api/sensores", () => store.Execute(() => store.Sensores.ToList()));

app.MapGet("/api/sensores/{id:guid}", (Guid id) =>
{
    var sensor = store.Execute(() => store.Sensores.FirstOrDefault(s => s.Id == id));
    return sensor is not null ? Results.Ok(sensor) : Results.NotFound();
});

app.MapGet("/api/sensores/{id:guid}/leituras", (Guid id, int? limit) =>
{
    var leituras = store.Execute(() =>
        store.Leituras
            .Where(l => l.SensorId == id)
            .OrderByDescending(l => l.Timestamp)
            .Take(limit ?? 20)
            .Reverse()
            .ToList());
    return leituras;
});

// --- Alertas ---
app.MapGet("/api/alertas", (int? limit) =>
    store.Execute(() => store.Alertas.Take(limit ?? 50).ToList()));

// --- SOS ---
app.MapGet("/api/sos", () => store.Execute(() => store.SosRequests.ToList()));

app.MapPost("/api/sos", async (CriarSosRequest request, IHubContext<AlertaHub> hub) =>
{
    var sos = new SosRequest(
        Guid.NewGuid(),
        request.NomeUtilizador,
        request.Latitude,
        request.Longitude,
        request.TipoEmergencia,
        StatusSos.Pendente,
        DateTime.UtcNow);

    store.Execute(() => store.SosRequests.Insert(0, sos));
    await hub.Clients.All.SendAsync("SosCriado", sos);
    await hub.Clients.All.SendAsync("ResumoAtualizado", store.ObterResumo());

    return Results.Created($"/api/sos/{sos.Id}", sos);
});

app.MapPut("/api/sos/{id:guid}/status", async (Guid id, StatusSos status, IHubContext<AlertaHub> hub) =>
{
    var found = false;
    store.Execute(() =>
    {
        var idx = store.SosRequests.FindIndex(s => s.Id == id);
        if (idx >= 0)
        {
            store.SosRequests[idx] = store.SosRequests[idx] with { Status = status };
            found = true;
        }
    });

    if (!found) return Results.NotFound();
    await hub.Clients.All.SendAsync("SosAtualizado", id, status);
    return Results.Ok();
});

// --- Abrigos ---
app.MapGet("/api/abrigos", () => store.Execute(() => store.Abrigos.ToList()));

// --- Ocorrências ---
app.MapGet("/api/ocorrencias", () => store.Execute(() => store.Ocorrencias.ToList()));

app.MapPost("/api/ocorrencias", async (CriarOcorrenciaRequest request, IHubContext<AlertaHub> hub) =>
{
    var ocorrencia = new Ocorrencia(
        Guid.NewGuid(),
        request.Tipo,
        request.Descricao,
        request.Latitude,
        request.Longitude,
        DateTime.UtcNow);

    store.Execute(() => store.Ocorrencias.Insert(0, ocorrencia));
    await hub.Clients.All.SendAsync("OcorrenciaCriada", ocorrencia);
    await hub.Clients.All.SendAsync("ResumoAtualizado", store.ObterResumo());

    return Results.Created($"/api/ocorrencias/{ocorrencia.Id}", ocorrencia);
});

// --- SMS ---
app.MapGet("/api/sms", (int? limit) =>
    store.Execute(() => store.SmsMessages.Take(limit ?? 30).ToList()));

// --- Modo Demonstração ---
app.MapPost("/api/demonstracao/iniciar", async (DemoModeService demo) =>
{
    await demo.IniciarDemonstracaoAsync();
    return Results.Ok(new { mensagem = "Simulação de cheia iniciada.", ativo = true });
});

app.MapPost("/api/demonstracao/parar", async (DemoModeService demo) =>
{
    await demo.PararDemonstracaoAsync();
    return Results.Ok(new { mensagem = "Simulação de cheia parada.", ativo = false });
});

app.MapGet("/api/demonstracao/status", () =>
    store.Execute(() => new { ativo = store.ModoDemonstracaoAtivo, fator = store.FatorDemonstracao }));

// --- Leituras globais ---
app.MapGet("/api/leituras", (int? limit) =>
    store.Execute(() =>
        store.Leituras
            .OrderByDescending(l => l.Timestamp)
            .Take(limit ?? 50)
            .ToList()));

app.MapHub<AlertaHub>("/hubs/alerta");

app.MapGet("/", () => Results.Ok(new
{
    nome = "Alerta Cheias Moçambique API",
    versao = "1.0.0",
    status = "Operacional"
}));

app.Run("http://localhost:5000");
