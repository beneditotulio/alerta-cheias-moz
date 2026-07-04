using AlertaCheiasMoz.Api.Models;

namespace AlertaCheiasMoz.Api.Services;

public class InMemoryDataStore
{
    private readonly object _lock = new();

    public List<Sensor> Sensores { get; } = [];
    public List<LeituraAgua> Leituras { get; } = [];
    public List<Alerta> Alertas { get; } = [];
    public List<SosRequest> SosRequests { get; } = [];
    public List<Abrigo> Abrigos { get; } = [];
    public List<Ocorrencia> Ocorrencias { get; } = [];
    public List<SmsMessage> SmsMessages { get; } = [];

    public bool ModoDemonstracaoAtivo { get; set; }
    public double FatorDemonstracao { get; set; } = 1.0;

    public void Seed()
    {
        lock (_lock)
        {
            if (Sensores.Count > 0) return;

            var sensores = new[]
            {
                ("Sensor Zambeze - Tete", "Rio Zambeze", -16.1564, 33.5867),
                ("Sensor Zambeze - Caia", "Rio Zambeze", -17.8333, 35.3167),
                ("Sensor Púnguè - Beira", "Rio Púnguè", -19.8333, 34.8500),
                ("Sensor Búzi - Chimoio", "Rio Búzi", -19.1167, 33.4833),
                ("Sensor Limpopo - Xai-Xai", "Rio Limpopo", -25.0500, 33.6500),
                ("Sensor Incomati - Maputo", "Rio Incomati", -25.9655, 32.5832),
                ("Sensor Licungo - Quelimane", "Rio Licungo", -17.8764, 36.8873),
                ("Sensor Revúboè - Nampula", "Rio Revúboè", -15.1167, 39.2667)
            };

            foreach (var (nome, rio, lat, lng) in sensores)
            {
                var nivel = Random.Shared.Next(15, 45);
                Sensores.Add(new Sensor(
                    Guid.NewGuid(), nome, rio, lat, lng,
                    EstadoSensor.Ativo, nivel, AlertRules.ObterNivel(nivel)));
            }

            var abrigos = new[]
            {
                ("Centro Comunitário Tete", -16.1600, 33.5900, 500),
                ("Escola Secundária Beira", -19.8200, 34.8600, 800),
                ("Estádio Municipal Chimoio", -19.1200, 33.4900, 1200),
                ("Centro Cultural Maputo", -25.9700, 32.5800, 600),
                ("Salão Paroquial Quelimane", -17.8800, 36.8900, 400),
                ("Centro Desportivo Xai-Xai", -25.0600, 33.6600, 350)
            };

            foreach (var (nome, lat, lng, cap) in abrigos)
            {
                Abrigos.Add(new Abrigo(Guid.NewGuid(), nome, lat, lng, cap, Random.Shared.Next(0, cap / 4)));
            }

            Ocorrencias.AddRange(new[]
            {
                new Ocorrencia(Guid.NewGuid(), TipoOcorrencia.Infraestrutura,
                    "Ponte parcialmente submersa na estrada principal", -19.8300, 34.8400, DateTime.UtcNow.AddHours(-2)),
                new Ocorrencia(Guid.NewGuid(), TipoOcorrencia.Agua,
                    "Água invadiu casas no bairro Munhava", -19.8400, 34.8700, DateTime.UtcNow.AddHours(-1)),
                new Ocorrencia(Guid.NewGuid(), TipoOcorrencia.Saude,
                    "Posto de saúde sem medicamentos essenciais", -16.1500, 33.5800, DateTime.UtcNow.AddMinutes(-30))
            });
        }
    }

    public DashboardResumo ObterResumo()
    {
        lock (_lock)
        {
            return new DashboardResumo(
                Sensores.Count,
                Sensores.Count(s => s.Estado == EstadoSensor.Ativo),
                Alertas.Count,
                Alertas.Count(a => a.Nivel == NivelAlerta.Vermelho),
                SosRequests.Count,
                SosRequests.Count(s => s.Status == StatusSos.Pendente),
                Abrigos.Count,
                Abrigos.Sum(a => a.Capacidade - a.Ocupacao),
                Ocorrencias.Count,
                ModoDemonstracaoAtivo);
        }
    }

    public T Execute<T>(Func<T> action)
    {
        lock (_lock) return action();
    }

    public void Execute(Action action)
    {
        lock (_lock) action();
    }
}
