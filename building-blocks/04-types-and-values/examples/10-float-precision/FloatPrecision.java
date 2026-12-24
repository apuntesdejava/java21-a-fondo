class FloatPrecision {
    public static void main(String[] args) {
        float f = 16_777_216f;
        double d = 16_777_216d;
        System.out.println(f == f + 1f);
        System.out.println(d == d + 1d);
    }
}
