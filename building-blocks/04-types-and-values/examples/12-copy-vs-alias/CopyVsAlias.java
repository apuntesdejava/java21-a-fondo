class CopyVsAlias {
    public static void main(String[] args) {
        int n = 7;
        int m = n;
        m = 9;
        int[] values = {7};
        int[] alias = values;
        alias[0] = 9;
        System.out.println(n);
        System.out.println(values[0]);
    }
}
