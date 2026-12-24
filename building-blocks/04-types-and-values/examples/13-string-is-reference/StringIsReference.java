class StringIsReference {
    public static void main(String[] args) {
        String s = "hola";
        Object o = s;
        System.out.println(o instanceof String);
    }
}
