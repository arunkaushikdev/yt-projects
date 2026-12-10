import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        var names = new ArrayList<String>();
        String choice = "";

        while (!choice.equals("quit")) {
            System.out.print("add, list or quit: ");
            choice = sc.nextLine();
            if (choice.equals("add")) {
                System.out.print("Name: ");
                names.add(sc.nextLine());
            } else if (choice.equals("list")) {
                System.out.println(names);
            }
        }
    }
}
