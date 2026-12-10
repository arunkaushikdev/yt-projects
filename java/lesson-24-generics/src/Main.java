public class Main {
    static <T extends Number> double total(T a, T b) {
        return a.doubleValue() + b.doubleValue();
    }

    public static void main(String[] args) {
        System.out.println(total(2, 3));
        System.out.println(total(1.5, 2.25));
    }
}
