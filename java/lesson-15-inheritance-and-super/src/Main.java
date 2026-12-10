public class Main {
    public static void main(String[] args) {
        new Manager().work();
    }
}

class Employee {
    void work() { System.out.println("Writes reports"); }
}

class Manager extends Employee {
    @Override
    void work() {
        super.work();
        System.out.println("Leads the team");
    }
}
