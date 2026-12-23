    pick = -> x {
      case x
      when 1267650600228229401496703205376 then :beyond_long
      when 10_000_000_000                  then :beyond_int
      when 1                               then :fits_int
      else                                      :other
      end
    }

    [1267650600228229401496703205376, 10_000_000_000, 1, :nope].map(&pick).should ==
      [:beyond_long, :beyond_int, :fits_int, :other]
