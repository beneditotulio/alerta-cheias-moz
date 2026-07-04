using AlertaCheiasMoz.Api.Models;

namespace AlertaCheiasMoz.Api.Services;

public static class AlertRules
{
    public static NivelAlerta ObterNivel(double nivelCm) => nivelCm switch
    {
        <= 50 => NivelAlerta.Verde,
        <= 70 => NivelAlerta.Amarelo,
        <= 90 => NivelAlerta.Laranja,
        _ => NivelAlerta.Vermelho
    };

    public static string ObterMensagem(NivelAlerta nivel, string sensorNome, string rio, double nivelCm) => nivel switch
    {
        NivelAlerta.Verde => $"Nível normal no sensor {sensorNome} ({rio}): {nivelCm:F0} cm.",
        NivelAlerta.Amarelo => $"Atenção: nível elevado no sensor {sensorNome} ({rio}): {nivelCm:F0} cm. Monitorar situação.",
        NivelAlerta.Laranja => $"Perigo: nível crítico no sensor {sensorNome} ({rio}): {nivelCm:F0} cm. Preparar evacuação.",
        NivelAlerta.Vermelho => $"ALERTA VERMELHO: Enchente iminente no sensor {sensorNome} ({rio}): {nivelCm:F0} cm. Evacuar imediatamente!",
        _ => $"Alerta no sensor {sensorNome}."
    };

    public static string ObterCorHex(NivelAlerta nivel) => nivel switch
    {
        NivelAlerta.Verde => "#22c55e",
        NivelAlerta.Amarelo => "#eab308",
        NivelAlerta.Laranja => "#f97316",
        NivelAlerta.Vermelho => "#ef4444",
        _ => "#6b7280"
    };
}
