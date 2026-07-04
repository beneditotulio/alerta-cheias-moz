using AlertaCheiasMoz.Api.Hubs;
using AlertaCheiasMoz.Api.Models;
using Microsoft.AspNetCore.SignalR;

namespace AlertaCheiasMoz.Api.Services;

public class SimulationBackgroundService : BackgroundService
{
    private readonly InMemoryDataStore _store;
    private readonly IHubContext<AlertaHub> _hub;
    private readonly ILogger<SimulationBackgroundService> _logger;

    private static readonly string[] NumerosSms =
    [
        "+258 84 123 4567",
        "+258 85 234 5678",
        "+258 86 345 6789",
        "+258 87 456 7890",
        "+258 82 567 8901"
    ];

    public SimulationBackgroundService(
        InMemoryDataStore store,
        IHubContext<AlertaHub> hub,
        ILogger<SimulationBackgroundService> logger)
    {
        _store = store;
        _hub = hub;
        _logger = logger;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        _store.Seed();

        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                await SimularCicloAsync();
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Erro na simulação");
            }

            await Task.Delay(5000, stoppingToken);
        }
    }

    private async Task SimularCicloAsync()
    {
        var novosAlertas = new List<Alerta>();
        var novosSms = new List<SmsMessage>();
        var leiturasNovas = new List<LeituraAgua>();

        _store.Execute(() =>
        {
            for (var i = 0; i < _store.Sensores.Count; i++)
            {
                var sensor = _store.Sensores[i];
                if (sensor.Estado != EstadoSensor.Ativo) continue;

                var delta = _store.ModoDemonstracaoAtivo
                    ? Random.Shared.Next(8, 20) * _store.FatorDemonstracao
                    : Random.Shared.Next(-5, 8);

                var novoNivel = Math.Clamp(sensor.NivelAguaCm + delta, 5, 150);
                var novoRisco = AlertRules.ObterNivel(novoNivel);

                var leitura = new LeituraAgua(Guid.NewGuid(), sensor.Id, novoNivel, DateTime.UtcNow);
                leiturasNovas.Add(leitura);
                _store.Leituras.Add(leitura);

                if (_store.Leituras.Count > 500)
                    _store.Leituras.RemoveRange(0, _store.Leituras.Count - 500);

                var sensorAtualizado = sensor with { NivelAguaCm = novoNivel, NivelRisco = novoRisco };
                _store.Sensores[i] = sensorAtualizado;

                if (novoRisco >= NivelAlerta.Amarelo &&
                    (novoRisco > sensor.NivelRisco || _store.ModoDemonstracaoAtivo))
                {
                    var alerta = CriarAlerta(sensorAtualizado, novoRisco, novoNivel);
                    novosAlertas.Add(alerta);
                    _store.Alertas.Insert(0, alerta);

                    if (novoRisco == NivelAlerta.Vermelho)
                    {
                        novosSms.Add(CriarSms(alerta));
                    }
                }
            }

            if (_store.ModoDemonstracaoAtivo && Random.Shared.NextDouble() > 0.5)
            {
                GerarSosSimulado();
            }

            if (_store.Alertas.Count > 100)
                _store.Alertas.RemoveRange(100, _store.Alertas.Count - 100);
        });

        await _hub.Clients.All.SendAsync("SensoresAtualizados", _store.Sensores.ToList());
        await _hub.Clients.All.SendAsync("LeiturasAtualizadas", leiturasNovas);
        await _hub.Clients.All.SendAsync("ResumoAtualizado", _store.ObterResumo());

        foreach (var alerta in novosAlertas)
        {
            await _hub.Clients.All.SendAsync("AlertaCriado", alerta);
        }

        foreach (var sms in novosSms)
        {
            await _hub.Clients.All.SendAsync("SmsEnviado", sms);
        }

        if (_store.ModoDemonstracaoAtivo)
        {
            await _hub.Clients.All.SendAsync("ModoDemonstracaoAtualizado", new
            {
                ativo = true,
                fator = _store.FatorDemonstracao
            });
        }
    }

    private static Alerta CriarAlerta(Sensor sensor, NivelAlerta nivel, double nivelCm)
    {
        return new Alerta(
            Guid.NewGuid(),
            nivel,
            AlertRules.ObterMensagem(nivel, sensor.Nome, sensor.Rio, nivelCm),
            DateTime.UtcNow,
            sensor.Id,
            sensor.Rio);
    }

    private SmsMessage CriarSms(Alerta alerta)
    {
        var sms = new SmsMessage(
            Guid.NewGuid(),
            NumerosSms[Random.Shared.Next(NumerosSms.Length)],
            $"ALERTA CHEIAS MOZ: {alerta.Mensagem} Evite zonas ribeirinhas.",
            DateTime.UtcNow,
            StatusSms.Enviado);

        _store.SmsMessages.Insert(0, sms);
        if (_store.SmsMessages.Count > 50)
            _store.SmsMessages.RemoveRange(50, _store.SmsMessages.Count - 50);

        return sms;
    }

    private void GerarSosSimulado()
    {
        var sensor = _store.Sensores[Random.Shared.Next(_store.Sensores.Count)];
        var sos = new SosRequest(
            Guid.NewGuid(),
            $"Cidadão {Random.Shared.Next(100, 999)}",
            sensor.Latitude + (Random.Shared.NextDouble() - 0.5) * 0.05,
            sensor.Longitude + (Random.Shared.NextDouble() - 0.5) * 0.05,
            TipoEmergencia.Enchente,
            StatusSos.Pendente,
            DateTime.UtcNow);

        _store.SosRequests.Insert(0, sos);
        _ = _hub.Clients.All.SendAsync("SosCriado", sos);
    }
}
