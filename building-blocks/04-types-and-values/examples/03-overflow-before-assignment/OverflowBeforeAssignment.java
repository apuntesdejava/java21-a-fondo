class OverflowBeforeAssignment {
    public static void main(String[] args) {
        long a = Integer.MAX_VALUE + 1;
        long b = Integer.MAX_VALUE + 1L;
        System.out.println(a);
        System.out.println(b);
    }
}
