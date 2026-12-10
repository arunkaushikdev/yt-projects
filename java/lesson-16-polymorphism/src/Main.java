public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        if (a instanceof Dog d) {
            d.fetch();
        }
    }
}

class Animal { }

class Dog extends Animal {
    void fetch() { System.out.println("Fetching the ball"); }
}
