class CharUtf16 {
    public static void main(String[] args) {
        String s = "😀";
        System.out.println(s.length());
        System.out.println(s.codePointCount(0, s.length()));
        System.out.printf("%04X %04X%n", (int)s.charAt(0), (int)s.charAt(1));
    }
}
