import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> n = new ArrayList<>(List.of(10, 20, 30));

        n.remove(1);
        System.out.println(n);

        n.remove(Integer.valueOf(30));
        System.out.println(n);
    }
}
