    def b(&); c(&) end
    def c(&); yield :non_null end

    b { |c| c }.should == :non_null
