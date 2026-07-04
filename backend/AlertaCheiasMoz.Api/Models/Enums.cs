namespace AlertaCheiasMoz.Api.Models;

public enum NivelAlerta
{
    Verde,
    Amarelo,
    Laranja,
    Vermelho
}

public enum EstadoSensor
{
    Ativo,
    Inativo,
    Manutencao
}

public enum StatusSos
{
    Pendente,
    EmAtendimento,
    Resolvido
}

public enum TipoEmergencia
{
    Enchente,
    Saude,
    Alimentacao,
    Infraestrutura,
    Outro
}

public enum TipoOcorrencia
{
    Agua,
    Saude,
    Infraestrutura,
    Alimentacao
}

public enum StatusSms
{
    Enviado,
    Falhou
}
