class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __clean(name)
    clean = name.to_s.scrub("_").tr("^A-Za-z0-9_", "_")
    clean.empty? || clean.match?(/\A[0-9]/) ? "_#{clean}" : clean
end
def __prop_set(object, name, value)
    if Hash === object || (Array === object && Integer === name)
        object[name] = value
    elsif object.respond_to?("#{name}=")
        object.public_send("#{name}=", value)
    elsif !object.frozen?
        object.instance_variable_set(:"@#{__clean(name)}", value)
    end
    value
end
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
class Base_15
    def initialize(*)
    end
    def self.hello(*)
        raise(3)
        return 0
    end
end
begin
    v42 = Base_15.hello()
    raise(__thrown(v42))
rescue StandardError, SystemStackError => v6
    v6 = __caught(v6)
    retry
    v26 = __prop_set("boom", "n", "n")
    puts(v26)
ensure
    puts("done")
end
