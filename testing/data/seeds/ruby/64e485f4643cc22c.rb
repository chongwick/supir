  module M
    class A
      class << self
        attr_accessor :at
        def workflow_rule
          yield self
        end

        def eval_str(str)
          eval(str)
        end
      end
    end
  end
  begin
    M::A.eval_str(<<-END)
    workflow_rule do |r|
      r.at 1
    end
    END
  rescue ArgumentError => e
    print "ok"
  end
