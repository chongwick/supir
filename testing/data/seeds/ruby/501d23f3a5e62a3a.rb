    Random.srand # Reset to random seed in case .srand was called previously
    Random.srand(0).should_not == Random.srand(0)
