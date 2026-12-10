import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int secret = 42;
        boolean won = false;
        for (int i = 1; i <= 3 && !won; i++) {
            System.out.print("Try " + i + ": ");
            won = sc.nextInt() == secret;
        }

        System.out.println(won ? "You win!" : "Out of tries");
    }
}
