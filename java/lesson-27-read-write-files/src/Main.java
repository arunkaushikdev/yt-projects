import java.nio.file.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Path file = Path.of("ghost.txt");
        System.out.println(Files.exists(file));
        try {
            Files.readString(file);
        } catch (NoSuchFileException e) {
            System.out.println("Not found: " + e.getMessage());
        }
    }
}
