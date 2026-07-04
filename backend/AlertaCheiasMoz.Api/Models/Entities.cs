namespace AlertaCheiasMoz.Api.Models;

public record Sensor(
    Guid Id,
    string Nome,
    string Rio,
    double Latitude,
    double Longitude,
    EstadoSensor Estado,
    double NivelAguaCm,
    NivelAlerta NivelRisco
);

public record LeituraAgua(
    Guid Id,
    Guid SensorId,
    double NivelAguaCm,
    DateTime Timestamp
);

public record Alerta(
    Guid Id,
    NivelAlerta Nivel,
    string Mensagem,
    DateTime Data,
    Guid? SensorId,
    string? Rio
);

public record SosRequest(
    Guid Id,
    string NomeUtilizador,
    double Latitude,
    double Longitude,
    TipoEmergencia TipoEmergencia,
    StatusSos Status,
    DateTime Data
);

public record Abrigo(
    Guid Id,
    string Nome,
    double Latitude,
    double Longitude,
    int Capacidade,
    int Ocupacao
);

public record Ocorrencia(
    Guid Id,
    TipoOcorrencia Tipo,
    string Descricao,
    double Latitude,
    double Longitude,
    DateTime Data
);

public record SmsMessage(
    Guid Id,
    string Numero,
    string Mensagem,
    DateTime Data,
    StatusSms Status
);

public record DashboardResumo(
    int TotalSensores,
    int SensoresAtivos,
    int TotalAlertas,
    int AlertasVermelhos,
    int TotalSos,
    int SosPendentes,
    int TotalAbrigos,
    int CapacidadeDisponivel,
    int TotalOcorrencias,
    bool ModoDemonstracaoAtivo
);

public record IniciarDemonstracaoRequest(bool Ativo);

public record CriarSosRequest(
    string NomeUtilizador,
    double Latitude,
    double Longitude,
    TipoEmergencia TipoEmergencia
);

public record CriarOcorrenciaRequest(
    TipoOcorrencia Tipo,
    string Descricao,
    double Latitude,
    double Longitude
);
