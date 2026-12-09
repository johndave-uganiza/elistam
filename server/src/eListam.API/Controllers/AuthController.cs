using eListam.Application.DTOs.Auth;
using eListam.Application.Services.Interfaces.Auth;
using eListam.API.Constants;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;


namespace eListamAPI.Controllers
{
    [ApiController]
    [Route("/api/[controller]")]
    [Authorize(Roles = "Admin")]
    public class AuthController : Controller
    {
        #region Fields
        private readonly IAuthService _authService;
        #endregion

        #region Constructor
        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }
        #endregion

        #region Users
        [HttpGet("users")]
        public async Task<IActionResult> GetAsync()
        {
            var result = await _authService.GetAsync();
            return this.GetObjectResult(result);
        }
        #endregion

        #region Login
        [AllowAnonymous]
        [HttpPost("login")]
        public async Task<IActionResult> LoginAsync([FromBody] LoginRequest request)
        {
            var result = await _authService.LoginAsync(request);

            if (result.IsSuccess && !string.IsNullOrEmpty(result.Data?.Token))
            {
                Response.Headers.CacheControl = "no-store";
                Response.Cookies.Append(Auth.CookieName, result.Data.Token, new CookieOptions
                {
                    HttpOnly = true,
                    Secure = true,
                    SameSite = SameSiteMode.None,
                    Path = "/api",
                    Expires = DateTimeOffset.UtcNow.AddHours(1)
                });
                result.Data = null;
            }

            return this.GetObjectResult(result);
        }
        #endregion

        [HttpGet("session")]
        public IActionResult Session()
        {
            return Ok(new
            {
                isAuthenticated = User.Identity?.IsAuthenticated == true
            });
        }

        #region LogoutAsync
        [AllowAnonymous]
        [HttpPost("logout")]
        public async Task<IActionResult> LogoutAsync()
        {
            var result = await _authService.LogoutAsync();
            Response.Cookies.Delete(Auth.CookieName, new CookieOptions
            {
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.None,
                Path = "/api"
            });
            return this.GetObjectResult(result);
        }
        #endregion

        #region Register
        //[AllowAnonymous]
        //[HttpPost("register")]
        //public async Task<IActionResult> Register([FromBody] RegisterRequest request)
        //{
        //    ApiResponse apiResponse = new ApiResponse();
        //    // Create new Application User if the RegisterDTO model is valid
        //    if (!ModelState.IsValid)
        //    {
        //        apiResponse.StatusCode = HttpStatusCode.BadRequest;
        //        apiResponse.IsSuccess = false;
        //        foreach (var value in ModelState.Values)
        //        {
        //            foreach (var error in value.Errors)
        //            {
        //                apiResponse.Messages = [error.ErrorMessage];
        //            }
        //        }

        //        return BadRequest(apiResponse);
        //    }


        //    ApplicationUser newApplicationUser = new ApplicationUser()
        //    {
        //        UserName = request.UserName,
        //        Email = request.Email,
        //        NormalizedUserName = request.UserName.ToUpper(),
        //        NormalizedEmail = request.Email.ToUpper()
        //    };

        //    var result = await _userManager.CreateAsync(newApplicationUser, request.Password);
        //    if (!result.Succeeded)
        //    {
        //        foreach (var error in result.Errors)
        //        {
        //            apiResponse.Messages = [error.Description];
        //        }
        //        apiResponse.StatusCode = HttpStatusCode.BadRequest;
        //        apiResponse.IsSuccess = false;
        //        return BadRequest(apiResponse);
        //    }

        //    // Create roles if not exist
        //    if (!await _roleManager.RoleExistsAsync(Role.Admin))
        //    {
        //        await _roleManager.CreateAsync(new IdentityRole(Role.Admin));
        //        await _roleManager.CreateAsync(new IdentityRole(Role.Demo));
        //    }

        //    // Assign the given role
        //    if (request.Role.Equals(Role.Admin, StringComparison.CurrentCultureIgnoreCase))
        //    {
        //        await _userManager.AddToRoleAsync(newApplicationUser, Role.Admin);
        //    }
        //    else
        //    {
        //        await _userManager.AddToRoleAsync(newApplicationUser, Role.User);
        //    }

        //    apiResponse.StatusCode = HttpStatusCode.OK;
        //    apiResponse.IsSuccess = true;
        //    return Ok(apiResponse);
        //}
        #endregion
    }
}
