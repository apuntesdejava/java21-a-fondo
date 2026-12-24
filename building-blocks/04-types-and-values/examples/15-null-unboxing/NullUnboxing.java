class NullUnboxing {
    public static void main(String[] args) {
        Integer n = null;
        System.out.println(n == null);
        try {
            System.out.println(n == 0);
        } catch(NullPointerException e) {
            System.out.println(e.getClass().getSimpleName());
        }
    }
}
