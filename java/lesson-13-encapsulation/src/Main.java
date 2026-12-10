public class Main {
    public static void main(String[] args) {
        User u = new User();
        u.setAge(25);
        u.setAge(-3);
        System.out.println(u.getAge());
    }
}

class User {
    private int age;

    void setAge(int value) {
        if (value < 0) System.out.println("Invalid age");
        else age = value;
    }

    int getAge() { return age; }
}
