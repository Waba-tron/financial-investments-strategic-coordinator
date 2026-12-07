using FinancialInvestmentStrategicCoordinator.Application.Auth;
using FinancialInvestmentStrategicCoordinator.Application.Auth.Commands.Login;
using FinancialInvestmentStrategicCoordinator.Application.Auth.Commands.Register;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace FinancialInvestmentStrategicCoordinator.API.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly IMediator _mediator;

    public AuthController(IMediator mediator) => _mediator = mediator;

    [HttpPost("register")]
    public async Task<ActionResult<AuthResponse>> Register(RegisterCommand registerCommand, CancellationToken cancellationToken)
    {
        var result = await _mediator.Send(registerCommand, cancellationToken);
        return Ok(result);
    }

    [HttpPost("login")]
    public async Task<ActionResult<AuthResponse>> Login(LoginCommand loginCommand, CancellationToken cancellationToken)
    {
        var result = await _mediator.Send(loginCommand, cancellationToken);
        return Ok(result);
    }
}
