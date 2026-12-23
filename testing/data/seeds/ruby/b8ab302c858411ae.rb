    Random.srand # Reset to random seed in case .srand was called previously
    Random.srand.should_not == Random.srand
