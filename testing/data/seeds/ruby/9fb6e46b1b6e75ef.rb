    splatted_array = Array[3, 4, 5]
    splatted_array2 = Array[6, 7, 8]
    Array[1, 2, *splatted_array, *splatted_array2].should == [1, 2, 3, 4, 5, 6, 7, 8]
