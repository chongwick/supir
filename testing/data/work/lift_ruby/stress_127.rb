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
v23 = nil
v52 = nil
v35 = nil
def fact_1(v3 = [], *)
    v6 = nil
    v37 = nil
    v5 = (v3 <= v37 rescue __php_op(:<=, v3, v37))
    if v5
        return
        v6 = 1
    end
    return v6
end
v64 = nil
v16 = fact_1(v64)
v49 = 0
v66 = v49
v49 = (v49 + 1 rescue __num(v49) + 1)
v45 = (v66.respond_to?(:call) ? v66.call(2) : nil)
puts(v45)
v47 = nil
sw_57 = case v47
when 6 then 0
else 1
end
while true
    if sw_57 <= 0
    end
    if sw_57 <= 1
        v35 = ->(v37 = nil, *) do
            v34 = 0
            v34 = (v34 + v37 rescue __js_op(:+, v34, v37))
            v40 = (v34 < 0 rescue __js_op(:<, v34, 0))
            if v40
                v42 = (v35.respond_to?(:call) ? v35.call(v37) : nil)
            end
            return 2
        end
        v62 = __append((v35 ||= []), 2)
    end
    break
end
v18 = __assert(5, true)
while (v52 = (v49 < 9 rescue __php_op(:<, v49, 9)))
    v49 = (v49 - 1 rescue __num(v49) - 1)
    begin
        next
    rescue StandardError, SystemStackError => v64
        v64 = __caught(v64)
        break
    end
end
v3 = nil
v20 = __foreign("strlen", v52)
v11 = (v20 - 0 rescue __js_op(:-, v20, 0))
v12 = fact_1(v11)
v6 = (v3 || v12)
v23 = ->(v25 = nil, *) do
    return
    v22 = []
    v22 = (v22 + v25 rescue __js_op(:+, v22, v25))
    puts(method(:fact_1))
    v67 = nil
    v28 = (v67 < 5 rescue __php_op(:<, v67, 5))
    if v28
        v30 = (v23.respond_to?(:call) ? v23.call(v6) : nil)
    end
    v37 = nil
    v5 = (v3 <= v37 rescue __php_op(:<=, v3, v37))
    return v5
end
puts(v66)
