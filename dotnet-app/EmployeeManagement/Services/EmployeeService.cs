using EmployeeManagement.Models;

namespace EmployeeManagement.Services
{
    public class EmployeeService
    {
        private static readonly List<Employee> _employees = new()
        {
            new Employee { Id = 1, Name = "John Doe", Email = "john.doe@company.com", Department = "Engineering", Designation = "Senior Developer", Phone = "555-0101" },
            new Employee { Id = 2, Name = "Jane Smith", Email = "jane.smith@company.com", Department = "Marketing", Designation = "Marketing Manager", Phone = "555-0102" },
            new Employee { Id = 3, Name = "Bob Johnson", Email = "bob.johnson@company.com", Department = "HR", Designation = "HR Specialist", Phone = "555-0103" },
            new Employee { Id = 4, Name = "Alice Williams", Email = "alice.williams@company.com", Department = "Engineering", Designation = "QA Engineer", Phone = "555-0104" },
            new Employee { Id = 5, Name = "Charlie Brown", Email = "charlie.brown@company.com", Department = "Finance", Designation = "Financial Analyst", Phone = "555-0105" }
        };

        private static int _nextId = 6;

        public List<Employee> GetAll() => _employees.ToList();

        public Employee? GetById(int id) => _employees.FirstOrDefault(e => e.Id == id);

        public Employee Add(Employee employee)
        {
            employee.Id = _nextId++;
            _employees.Add(employee);
            return employee;
        }

        public Employee? Update(Employee employee)
        {
            var existing = _employees.FirstOrDefault(e => e.Id == employee.Id);
            if (existing == null) return null;

            existing.Name = employee.Name;
            existing.Email = employee.Email;
            existing.Department = employee.Department;
            existing.Designation = employee.Designation;
            existing.Phone = employee.Phone;
            return existing;
        }

        public bool Delete(int id)
        {
            var employee = _employees.FirstOrDefault(e => e.Id == id);
            if (employee == null) return false;
            _employees.Remove(employee);
            return true;
        }

        public int GetTotalCount() => _employees.Count;

        public int GetDepartmentCount() => _employees.Select(e => e.Department).Distinct().Count();
    }
}
