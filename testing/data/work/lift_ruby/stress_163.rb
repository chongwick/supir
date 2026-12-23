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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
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
v46 = nil
v23 = ("A" * 65536)
v43 = __foreign("strlen", true)
puts(v43)
v44 = nil
v29 = nil
v20 = Float::EPSILON
puts(0, (-7), 9223372036854775807, 1.5, v23, v44, 5, "text\n\"q\" $x \#{y}", "caf\u{e9} \u{2603}", v29, 9223372036854775807, v20, true)
v14 = nil
puts(v29)
v17 = 9223372036854775807
v18 = true
v19 = Float::MAX
v21 = (-Float::INFINITY)
while __php_true(v44)
    v51 = (v21 < v14 rescue __js_op(:<, v21, v14))
    v51 = (v51 + 1 rescue __num(v51) + 1)
    break
    v58 = 0
    v58 = (v58 + 1 rescue __num(v58) + 1)
end
begin
    v46 = ->(v48 = nil, *) do
        v45 = 0
        v45 = (v45 + v48 rescue __js_op(:+, v45, v48))
        v51 = (v21 < v14 rescue __js_op(:<, v21, v14))
        if v51
            v53 = (v46.respond_to?(:call) ? v46.call(v48) : nil)
        end
        return v45
    end
    return
    return
    v65 = __js_try(:%, Float::INFINITY, 3)
    sw_66 = 0
    while true
        if sw_66 <= 0
            v57 = []
            v71 = __append((v57 ||= []), "caf\u{e9} \u{2603}")
        end
        break
    end
rescue StandardError, SystemStackError => v82
    v82 = __caught(v82)
end
v73 = nil
def fact_25(v27 = 5, *)
    v29 = nil
    v34 = (v27 - true rescue __php_op(:-, v27, true))
    if __php_true(v34)
        v29 = 1
    end
    return v29
end
v27 = nil
v34 = (v27 - true rescue __php_op(:-, v27, true))
v35 = fact_25(v34)
v29 = (v73 * v35)
v22 = ""
v24 = []
