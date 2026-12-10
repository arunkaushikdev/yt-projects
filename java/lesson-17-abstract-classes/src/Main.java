public class Main {
    public static void main(String[] args) {
        new Square().describe();
        new Circle().describe();
    }
}

abstract class Shape {
    abstract String name();

    void describe() {
        System.out.println("I am a " + name());
    }
}

class Square extends Shape {
    String name() { return "square"; }
}
class Circle extends Shape {
    String name() { return "circle"; }
}
