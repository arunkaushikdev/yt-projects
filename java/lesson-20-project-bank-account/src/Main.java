public class Main {
    record Account(String owner, int balance) { }

    public static void main(String[] args) {
        Account[] bank = {
            new Account("Asha", 700),
            new Account("Ravi", 1200),
            new Account("Meena", 450)
        };

        int total = 0;
        for (Account a : bank) {
            System.out.println(a.owner() + " " + a.balance());
            total += a.balance();
        }
        System.out.println("Bank total: " + total);
    }
}
