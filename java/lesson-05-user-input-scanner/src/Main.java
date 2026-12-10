import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Your age: ");
        boolean ok = sc.hasNextInt();
        System.out.println(ok ? "Got a number" : "Not a number");
    }
}
