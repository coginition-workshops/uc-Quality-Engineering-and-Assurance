namespace EmployeeManagement.Models
{
    public class DashboardViewModel
    {
        public string Username { get; set; } = string.Empty;
        public int TotalEmployees { get; set; }
        public int TotalDepartments { get; set; }
        public string WelcomeMessage { get; set; } = string.Empty;
    }
}
