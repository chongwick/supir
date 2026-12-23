class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
v14 = nil
Object.define_method(:run) do
    return 2
    begin
        raise(v14)
    rescue StandardError, SystemStackError => v47
        v47 = __caught(v47)
    end
end
puts(7)
v43 = run()
puts(v43)
v14 = nil
def hot_15(v16 = nil, v17 = nil, *)
    return 1
end
v6 = nil
raise(__thrown(v6))
