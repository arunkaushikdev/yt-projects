public class Main {
    public static void main(String[] args) {
        Dog d = new Dog("Bruno", 3);
        System.out.println(d);
    }
}

class Dog {
    String name;
    int age;

    Dog(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public String toString() {
        return name + " (" + age + ")";
    }
}
