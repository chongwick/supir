class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
SEQ_FUNCTIONS = %w[Array Float Integer String caller format printf rand sprintf srand].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __append(object, value)
    if Hash === object
        object[(object.keys.grep(Integer).max || -1) + 1] = value
    elsif object.respond_to?(:<<)
        object << value
    end
    value
rescue *SEQ_TOLERATED
    value
end
def __foreign(name, *args, **named, &block)
    if SEQ_FUNCTIONS.include?(name)
        begin
            __send__(name, *args, **named)
        rescue *SEQ_TOLERATED
            nil
        end
    elsif !name.start_with?("__") && (Object.private_method_defined?(name, false) || Object.method_defined?(name, false))
        __send__(name, *args, **named, &block)
    end
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
v3 = nil
v1 = 0
Object.define_method(:f) do
    v1 = 5
    v6 = v3.call()
    return v6
end
v8 = f()
v59 = 720
v62 = __foreign("strlen", "builtin")
v37 = __append((v59 ||= []), v62)
def fact_43(v45 = 5, *)
    v48 = nil
    v24 = 0
    v41 = v24
    v24 = (v24 + 1 rescue __num(v24) + 1)
    if __php_true(v41)
        v48 = 1
        begin
        rescue StandardError, SystemStackError => v65
            v65 = __caught(v65)
        end
    end
    return v48
end
v3 = ->(*) do
    v10 = 3
    return v1
end
puts(v1)
