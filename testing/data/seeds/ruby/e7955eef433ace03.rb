    blk = nil
    key = Object.new
    key.define_singleton_method(:<=>) {|_| blk.call(nil) }
    obj = Object.new.extend(Enumerable)
    obj.define_singleton_method(:each) do |&block|
      blk = block
      # sort_by collects the elements 16 at a time
      16.times { block.call(nil) }
    end

    assert_raise_with_message(RuntimeError, "sort_by reentered") do
      obj.sort_by { key }
    end
