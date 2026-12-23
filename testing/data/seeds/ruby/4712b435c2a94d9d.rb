    lit = "["
    10000.times { lit << "{}," }
    lit << "**{}]"

    assert_equal(10000, eval(lit).size)
