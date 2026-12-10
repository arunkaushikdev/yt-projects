import java.util.*;

public class Main {
    public static void main(String[] args) {
        Set<String> visitors = new HashSet<>();
        System.out.println(visitors.add("Asha"));
        System.out.println(visitors.add("Ravi"));
        System.out.println(visitors.add("Asha"));

        System.out.println("Unique: " + visitors.size());
    }
}
