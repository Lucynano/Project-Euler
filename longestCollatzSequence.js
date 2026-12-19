function longestCollatzSequence(limit) {
    let longest = 0;
    let startNbr = limit - 1;

    while (--limit) {
        let n = limit;
        let count = 1;

        while (n != 1) {
            if (n % 2 == 0) n /= 2;
            else n = (n * 3) + 1;

            count++;
        }

        if(count > longest) {
            longest = count;
            startNbr = limit;
        }
    }

    return startNbr;
}

console.log(longestCollatzSequence(5847));