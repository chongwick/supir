    k1 = Object.new
    k2 = Object.new
    def k1.hash; 5; end
    def k2.hash; 6; end

    h = {}
    h[k1] = :v1
    h[k2] = :v2

    def k1.hash; 1; end

    # The key should no longer be found as the #hash changed.
    # Hash values 0 and 1 should not conflict, even with 1-bit stored hash.
    h.key?(k1).should == false

    h.keys.include?(k1).should == true

    h.rehash.should.equal?(h)
    h.key?(k1).should == true
    h[k1].should == :v1
