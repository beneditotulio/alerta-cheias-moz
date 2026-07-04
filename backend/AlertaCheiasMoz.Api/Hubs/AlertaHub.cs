using Microsoft.AspNetCore.SignalR;

namespace AlertaCheiasMoz.Api.Hubs;

public class AlertaHub : Hub
{
    public override async Task OnConnectedAsync()
    {
        await Clients.Caller.SendAsync("Conectado", new { mensagem = "Ligação em tempo real estabelecida." });
        await base.OnConnectedAsync();
    }
}
