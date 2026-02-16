using Microsoft.AspNetCore.Mvc;
using EmployeeManagement.Models;
using EmployeeManagement.Services;

namespace EmployeeManagement.Controllers
{
    [Route("api")]
    [ApiController]
    public class ApiController : ControllerBase
    {
        private readonly EmployeeService _employeeService;
        private readonly AuthService _authService;

        public ApiController(EmployeeService employeeService, AuthService authService)
        {
            _employeeService = employeeService;
            _authService = authService;
        }

        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginViewModel model)
        {
            if (!ModelState.IsValid)
                return BadRequest(new { message = "Invalid input" });

            if (_authService.ValidateUser(model.Username, model.Password))
                return Ok(new { message = "Login successful", username = model.Username, token = "mock-jwt-token" });

            return Unauthorized(new { message = "Invalid username or password" });
        }

        [HttpGet("employees")]
        public IActionResult GetEmployees()
        {
            return Ok(_employeeService.GetAll());
        }

        [HttpGet("employees/{id}")]
        public IActionResult GetEmployee(int id)
        {
            var employee = _employeeService.GetById(id);
            if (employee == null) return NotFound(new { message = "Employee not found" });
            return Ok(employee);
        }

        [HttpPost("employees")]
        public IActionResult CreateEmployee([FromBody] Employee employee)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var created = _employeeService.Add(employee);
            return CreatedAtAction(nameof(GetEmployee), new { id = created.Id }, created);
        }

        [HttpPut("employees/{id}")]
        public IActionResult UpdateEmployee(int id, [FromBody] Employee employee)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            employee.Id = id;
            var updated = _employeeService.Update(employee);
            if (updated == null) return NotFound(new { message = "Employee not found" });
            return Ok(updated);
        }

        [HttpDelete("employees/{id}")]
        public IActionResult DeleteEmployee(int id)
        {
            if (!_employeeService.Delete(id))
                return NotFound(new { message = "Employee not found" });
            return Ok(new { message = "Employee deleted successfully" });
        }

        [HttpGet("dashboard/stats")]
        public IActionResult GetDashboardStats()
        {
            return Ok(new
            {
                totalEmployees = _employeeService.GetTotalCount(),
                totalDepartments = _employeeService.GetDepartmentCount()
            });
        }
    }
}
