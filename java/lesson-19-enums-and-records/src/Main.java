public class Main {
    record Point(int x, int y) { }

    public static void main(String[] args) {
        Point a = new Point(2, 3);
        Point b = new Point(2, 3);
        System.out.println(a.equals(b));
        System.out.println(a == b);
    }
}
