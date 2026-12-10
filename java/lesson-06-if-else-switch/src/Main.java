public class Main {
    public static void main(String[] args) {
        String size = "M";
        int price = switch (size) {
            case "S" -> 199;
            case "M" -> 249;
            case "L" -> 299;
            default -> 0;
        };
        System.out.println("Price: " + price);
    }
}
