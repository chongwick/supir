begin
    struct = Struct.new('Animal', :name, :legs, :eyeballs)
    struct.should == Struct::Animal
    struct.name.should == "Struct::Animal"
  ensure
    Struct.send(:remove_const, :Animal)
end
