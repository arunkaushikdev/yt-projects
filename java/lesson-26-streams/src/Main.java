import java.util.*;
import java.util.stream.Collectors;

public class Main {
    public static void main(String[] args) {
        var items = List.of("apple", "banana", "amla", "berry");
        var groups = items.stream()
            .collect(Collectors.groupingBy(w -> w.charAt(0)));
        System.out.println(groups);
    }
}
