public class Main {
    public static void main(String[] args) {
        try {
            throw new LowBalanceException("Need 500 more");
        } catch (LowBalanceException e) {
            System.out.println(e.getMessage());
        }
    }
}

class LowBalanceException extends Exception {
    LowBalanceException(String message) {
        super(message);
    }
}
