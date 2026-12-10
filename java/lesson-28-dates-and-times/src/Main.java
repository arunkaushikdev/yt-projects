import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        LocalTime start = LocalTime.of(18, 30);
        LocalTime end = start.plusMinutes(95);
        System.out.println(start + " to " + end);
    }
}
