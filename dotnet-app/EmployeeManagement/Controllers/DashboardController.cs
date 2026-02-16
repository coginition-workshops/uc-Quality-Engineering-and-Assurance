using Microsoft.AspNetCore.Mvc;
using EmployeeManagement.Models;
using EmployeeManagement.Services;

namespace EmployeeManagement.Controllers
{
    public class DashboardController : Controller
    {
        private readonly EmployeeService _employeeService;

        public DashboardController(EmployeeService employeeService)
        {
            _employeeService = employeeService;
        }

        public IActionResult Index()
        {
            var username = HttpContext.Session.GetString("Username");
            if (username == null)
                return RedirectToAction("Login", "Account");

            var model = new DashboardViewModel
            {
                Username = username,
                TotalEmployees = _employeeService.GetTotalCount(),
                TotalDepartments = _employeeService.GetDepartmentCount(),
                WelcomeMessage = $"Welcome back, {username}!"
            };

            return View(model);
        }
    }
}
