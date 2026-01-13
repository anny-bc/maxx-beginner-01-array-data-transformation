// =========================
// Provided data
// =========================
const employees = [
    { name: "Alice", department: "Engineering", salary: 95000, years: 3 },
    { name: "Bob", department: "Marketing", salary: 65000, years: 1 },
    { name: "Carol", department: "Engineering", salary: 120000, years: 5 },
    { name: "David", department: "Sales", salary: 70000, years: 2 },
    { name: "Eve", department: "Marketing", salary: 80000, years: 4 },
  ];
  
  // =========================
  // Task 1: High Earners
  // Goal: employees earning over $75,000
  // Use: filter
  // =========================
  /*
    Approach:
    - Keep only employees whose salary is greater than 75,000.
  */
  const highEarners = employees.filter((employee) => employee.salary > 75000);
  
  // =========================
  // Task 2: Department Summary (Average salary by department)
  // Use: reduce (+ Object.entries + reduce)
  // =========================
  /*
    Approach:
    Phase A:
    - Use reduce to build an object that tracks each department’s
      total salary and employee count.
  
    Phase B:
    - Convert that totals object into an averages object by dividing
      totalSalary / employeeCount for each department.
  */
  const departmentTotals = employees.reduce((acc, employee) => {
    const dept = employee.department;
  
    // Initialize the department bucket if it doesn't exist
    if (!acc[dept]) {
      acc[dept] = { totalSalary: 0, employeeCount: 0 };
    }
  
    // Add this employee's salary and increment the count
    acc[dept].totalSalary += employee.salary;
    acc[dept].employeeCount += 1;
  
    return acc;
  }, {});
  
  const departmentAverages = Object.entries(departmentTotals).reduce(
    (acc, [dept, data]) => {
      acc[dept] = data.totalSalary / data.employeeCount;
      return acc;
    },
    {}
  );
  
  // =========================
  // Task 3: Senior Staff
  // Goal: names of employees with 3+ years
  // Use: filter + map
  // =========================
  /*
    Approach:
    - Filter employees with years >= 3
    - Map the result to names only
  */
  const seniorStaffNames = employees
    .filter((employee) => employee.years >= 3)
    .map((employee) => employee.name);
  
  // =========================
  // Task 4: Total Payroll
  // Goal: sum of all salaries
  // Use: reduce
  // =========================
  /*
    Approach:
    - Start at 0
    - Add each employee.salary to the running total
  */
  const totalPayroll = employees.reduce((total, employee) => {
    return total + employee.salary;
  }, 0);
  
  // =========================
  // Task 5: Promotion Candidates
  // Goal: Engineering AND years >= 2 AND salary < 100000
  // Use: filter
  // =========================
  /*
    Approach:
    - Filter with all three conditions using &&
  */
  const promotionCandidates = employees.filter(
    (employee) =>
      employee.department === "Engineering" &&
      employee.years >= 2 &&
      employee.salary < 100000
  );
  
  // =========================
  // Tests (console output)
  // =========================
  console.log("Task 1 - High Earners (salary > 75,000):");
  console.log(highEarners);
  
  console.log("\nTask 2 - Average Salary by Department:");
  console.log(departmentAverages);
  
  console.log("\nTask 3 - Senior Staff Names (years >= 3):");
  console.log(seniorStaffNames);
  
  console.log("\nTask 4 - Total Payroll:");
  console.log(totalPayroll);
  
  console.log("\nTask 5 - Promotion Candidates:");
  console.log(promotionCandidates);
  