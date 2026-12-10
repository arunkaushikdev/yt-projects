public class Main {
    public static void main(String[] args) {
        Dog a = new Dog();
        a.name = "Bruno";
        Dog b = a;
        b.name = "Rocky";
        System.out.println(a.name);
    }
}

class Dog {
    String name;
}
