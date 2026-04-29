function func(num) {
    if (num <= 0) {
        return;
    }
    console.log(num);
    func(num - 1);
}

func(5);