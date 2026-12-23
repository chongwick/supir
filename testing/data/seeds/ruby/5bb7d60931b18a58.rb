    eval_count = 0
    enum = %w[Text1 Text2 Text3].lazy.select do
      eval_count += 1
      true
    end

    eval_count.should == 0
    enum.peek
    eval_count.should == 1
    enum.next
    eval_count.should == 1
