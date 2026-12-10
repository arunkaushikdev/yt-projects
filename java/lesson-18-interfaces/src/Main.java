public class Main {
    static void checkout(Payment p) {
        p.pay(499);
    }

    public static void main(String[] args) {
        checkout(new Card());
        checkout(new Upi());
    }
}

interface Payment {
    void pay(int amount);
}
class Card implements Payment {
    public void pay(int a) { System.out.println("Card: " + a); }
}
class Upi implements Payment {
    public void pay(int a) { System.out.println("UPI: " + a); }
}
