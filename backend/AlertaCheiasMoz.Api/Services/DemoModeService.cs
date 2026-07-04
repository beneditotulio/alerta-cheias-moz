using AlertaCheiasMoz.Api.Hubs;
using AlertaCheiasMoz.Api.Models;
using Microsoft.AspNetCore.SignalR;

namespace AlertaCheiasMoz.Api.Services;

public class DemoModeService
{
    private readonly InMemoryDataStore _store;
    private readonly IHubContext<AlertaHub> _hub;

    public DemoModeService(InMemoryDataStore store, IHubContext<AlertaHub> hub)
    {
        _store = store;
        _hub = hub;
    }

    public async Task IniciarDemonstracaoAsync()
    {
        _store.Execute(() =>
        {
            _store.ModoDemonstracaoAtivo = true;
            _store.FatorDemonstracao = 2.5;

            foreach (var i in Enumerable.Range(0, _store.Sensores.Count))
            {
                var s = _store.Sensores[i];
                _store.Sensores[i] = s with { NivelAguaCm = Math.Max(s.NivelAguaCm, 40) };
            }
        });

        await _hub.Clients.All.SendAsync("ModoDemonstracaoAtualizado", new { ativo = true, fator = _store.FatorDemonstracao });
        await _hub.Clients.All.SendAsync("ResumoAtualizado", _store.ObterResumo());
    }

    public async Task PararDemonstracaoAsync()
    {
        _store.Execute(() =>
        {
            _store.ModoDemonstracaoAtivo = false;
            _store.FatorDemonstracao = 1.0;

            for (var i = 0; i < _store.Sensores.Count; i++)
            {
                var s = _store.Sensores[i];
                var nivel = Random.Shared.Next(15, 45);
                _store.Sensores[i] = s with
                {
                    NivelAguaCm = nivel,
                    NivelRisco = AlertRules.ObterNivel(nivel)
                };
            }
        });

        await _hub.Clients.All.SendAsync("ModoDemonstracaoAtualizado", new { ativo = false, fator = 1.0 });
        await _hub.Clients.All.SendAsync("SensoresAtualizados", _store.Sensores.ToList());
        await _hub.Clients.All.SendAsync("ResumoAtualizado", _store.ObterResumo());
    }
}
