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
def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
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
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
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
def fact_21(v23 = 1, *)
    v25 = nil
    v39 = __foreign("strlen", "builtin")
    puts(v39)
    v40 = nil
    v25 = (v40 * 2 rescue __php_op(:*, v40, 2))
    return v25
end
v1 = []
v2 = 0
v44 = nil
v42 = nil
v41 = (v42 + v44 rescue __js_op(:+, v42, v44))
v6 = v2
v2 = (v2 + 1 rescue __num(v2) + 1)
v47 = (v41 < v6 rescue __js_op(:<, v41, v6))
if v47
    begin
        v23 = nil
        v35 = fact_21(6)
        v37 = __assert(v35, 720)
        v24 = (v23 <= v37 rescue __php_op(:<=, v23, v37))
        if v24
            v25 = 1
            sw_10 = 0
            while true
                if sw_10 <= 0
                    v15 = __append((v1 ||= []), v2)
                end
                break
            end
        end
    rescue StandardError, SystemStackError => v56
        v56 = __caught(v56)
    end
    while (5 < 9)
        break
        v25 = (v25 + 1 rescue __num(v25) + 1)
    end
    v49 = (v42.respond_to?(:call) ? v42.call(v44) : nil)
end
puts(v49)
