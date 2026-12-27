package id.lab.transfer.after.transfers.domain;

public record TransferQuote(long amount, long fee, long total) {
    public enum Error { INVALID_AMOUNT, INSUFFICIENT_FUNDS }

    public sealed interface Result permits Success, Rejection {}
    public record Success(TransferQuote quote) implements Result {}
    public record Rejection(Error error) implements Result {}

    public static Result calculate(long amount, long availableBalance) {
        if (amount <= 0) return new Rejection(Error.INVALID_AMOUNT);
        long fee = 2_500;
        if (amount > availableBalance - fee) return new Rejection(Error.INSUFFICIENT_FUNDS);
        return new Success(new TransferQuote(amount, fee, amount + fee));
    }
}
