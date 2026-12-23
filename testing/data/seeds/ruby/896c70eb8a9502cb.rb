      case 0
      in 0
        true
      end.should == true

      case 0
      in (
        -1..1)
        true
      end.should == true

      case 0
      in Integer
        true
      end.should == true

      case "0"
      in /0/
        true
      end.should == true

      case "0"
      in -> s { s == "0" }
        true
      end.should == true
